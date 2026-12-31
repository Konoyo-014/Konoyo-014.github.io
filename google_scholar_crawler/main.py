from datetime import datetime, timezone
import json
import os
import re

from bs4 import BeautifulSoup
import requests


def fetch_via_serpapi(scholar_id: str, api_key: str) -> dict:
    resp = requests.get(
        "https://serpapi.com/search.json",
        params={
            "engine": "google_scholar_author",
            "author_id": scholar_id,
            "api_key": api_key,
            "hl": "en",
            "num": "100",
        },
        timeout=25,
    )
    resp.raise_for_status()
    payload = resp.json()
    author_info = payload.get("author", {})
    cited_by = payload.get("cited_by", {}).get("table", [])

    def metric_all(key: str) -> int:
        for row in cited_by:
            if key in row:
                return int(row[key].get("all", 0))
        return 0

    publications = {}
    for article in payload.get("articles", []):
        pub_id = article.get("citation_id")
        if not pub_id:
            continue
        cited = article.get("cited_by", {}) or {}
        publications[pub_id] = {
            "author_pub_id": pub_id,
            "num_citations": int(cited.get("value") or 0),
            "citedby_url": cited.get("link", ""),
            "bib": {
                "title": article.get("title", ""),
                "pub_year": str(article.get("year", "")),
                "citation": article.get("publication", ""),
            },
        }

    return {
        "scholar_id": scholar_id,
        "name": author_info.get("name", ""),
        "affiliation": author_info.get("affiliations", ""),
        "citedby": metric_all("citations"),
        "hindex": metric_all("h_index"),
        "i10index": metric_all("i10_index"),
        "updated": datetime.now(timezone.utc).isoformat(),
        "publications": publications,
    }


def fetch_direct(scholar_id: str) -> dict:
    url = "https://scholar.google.com/citations"
    headers = {
        "User-Agent": (
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/131.0.0.0 Safari/537.36"
        ),
        "Accept-Language": "en-US,en;q=0.9",
    }
    resp = requests.get(
        url,
        params={"user": scholar_id, "hl": "en", "cstart": "0", "pagesize": "100"},
        headers=headers,
        timeout=25,
    )
    resp.raise_for_status()
    soup = BeautifulSoup(resp.text, "html.parser")

    canonical = soup.find("link", rel="canonical")
    if canonical is None or scholar_id not in canonical.get("href", ""):
        title = soup.title.get_text(strip=True) if soup.title else "unknown"
        raise RuntimeError(
            f"Google Scholar did not return a valid author page (title={title!r}). "
            "The runner IP may be blocked or challenged; configure SERPAPI_KEY or run update_stats.sh locally."
        )

    metrics = [int(td.get_text(strip=True)) for td in soup.select("td.gsc_rsb_std") if td.get_text(strip=True).isdigit()]
    if len(metrics) < 6:
        raise RuntimeError(f"Expected 6 citation table metrics, got {metrics}")

    name_el = soup.select_one("#gsc_prf_in")
    aff_el = soup.select_one(".gsc_prf_il")

    publications = {}
    for row in soup.select("tr.gsc_a_tr"):
        title_link = row.select_one("a.gsc_a_at")
        if title_link is None:
            continue
        href = title_link.get("href", "")
        match = re.search(r"citation_for_view=([^&]+)", href)
        if not match:
            continue
        pub_id = match.group(1)
        cite_el = row.select_one("a.gsc_a_ac")
        cite_text = cite_el.get_text(strip=True) if cite_el else ""
        num_citations = int(cite_text) if cite_text.isdigit() else 0
        citedby_url = cite_el.get("href", "") if cite_el else ""
        year_el = row.select_one("span.gsc_a_h")
        gray_divs = row.select("div.gs_gray")
        citation_str = gray_divs[1].get_text(" ", strip=True) if len(gray_divs) > 1 else ""

        publications[pub_id] = {
            "author_pub_id": pub_id,
            "num_citations": num_citations,
            "citedby_url": citedby_url,
            "bib": {
                "title": title_link.get_text(strip=True),
                "pub_year": year_el.get_text(strip=True) if year_el else "",
                "citation": citation_str,
            },
        }

    if not publications:
        raise RuntimeError("No publications parsed from Google Scholar profile.")

    return {
        "scholar_id": scholar_id,
        "name": name_el.get_text(strip=True) if name_el else "",
        "affiliation": aff_el.get_text(strip=True) if aff_el else "",
        "citedby": metrics[0],
        "hindex": metrics[2],
        "i10index": metrics[4],
        "updated": datetime.now(timezone.utc).isoformat(),
        "publications": publications,
    }


def main() -> None:
    scholar_id = os.environ["GOOGLE_SCHOLAR_ID"].strip()
    if not scholar_id:
        raise ValueError("GOOGLE_SCHOLAR_ID environment variable is empty")

    serpapi_key = os.environ.get("SERPAPI_KEY", "").strip()
    if serpapi_key:
        author = fetch_via_serpapi(scholar_id, serpapi_key)
    else:
        author = fetch_direct(scholar_id)

    if author["citedby"] <= 0 or not author["publications"]:
        raise RuntimeError("Refusing to write empty or zeroed citation data.")

    os.makedirs("results", exist_ok=True)
    with open("results/gs_data.json", "w", encoding="utf-8") as outfile:
        json.dump(author, outfile, ensure_ascii=False, indent=2)

    shieldio_data = {
        "schemaVersion": 1,
        "label": "citations",
        "message": str(author["citedby"]),
    }
    with open("results/gs_data_shieldsio.json", "w", encoding="utf-8") as outfile:
        json.dump(shieldio_data, outfile, ensure_ascii=False, indent=2)

    print(
        f"Updated stats for {author['name'] or scholar_id}: "
        f"citedby={author['citedby']}, hindex={author['hindex']}, "
        f"i10index={author['i10index']}, papers={len(author['publications'])}"
    )


if __name__ == "__main__":
    main()
