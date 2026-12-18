from datetime import datetime, timezone
import json
import os

from scholarly import scholarly


def main() -> None:
    scholar_id = os.environ["GOOGLE_SCHOLAR_ID"].strip()
    if not scholar_id:
        raise ValueError("GOOGLE_SCHOLAR_ID environment variable is empty")

    scholarly.set_timeout(15)
    scholarly.set_retries(1)
    author: dict = scholarly.search_author_id(scholar_id)
    scholarly.fill(author, sections=["basics", "indices", "counts", "publications"])
    author["updated"] = datetime.now(timezone.utc).isoformat()
    author["publications"] = {v["author_pub_id"]: v for v in author["publications"]}

    os.makedirs("results", exist_ok=True)
    with open("results/gs_data.json", "w", encoding="utf-8") as outfile:
        json.dump(author, outfile, ensure_ascii=False, indent=2)

    shieldio_data = {
        "schemaVersion": 1,
        "label": "citations",
        "message": str(author.get("citedby", 0)),
    }
    with open("results/gs_data_shieldsio.json", "w", encoding="utf-8") as outfile:
        json.dump(shieldio_data, outfile, ensure_ascii=False, indent=2)


if __name__ == "__main__":
    main()
