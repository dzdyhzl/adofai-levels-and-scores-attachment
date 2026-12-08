"""Independent Decimal oracle; run beside public-data.json to write expected.json."""
import json
from decimal import Decimal
from functools import cmp_to_key
from pathlib import Path
from urllib.parse import urlencode

root = Path(__file__).parent
raw = json.loads((root / "public-data.json").read_text(encoding="utf-8"), parse_float=Decimal)
rows = [p for p in raw["rows"] if not any(p.get(k) for k in ("isHidden", "isDeleted", "isDuplicate"))]
cases = [
    ("old-default", {}),
    ("at-least-99", {"minAccuracy": "99"}),
    ("at-most-98", {"maxAccuracy": "98"}),
    ("97-to-99", {"minAccuracy": "97", "maxAccuracy": "99"}),
    ("exact-100", {"minAccuracy": "100", "maxAccuracy": "100"}),
    ("raw-endpoint", {"player": "#54", "minAccuracy": "99.07259354013431", "maxAccuracy": "99.07259354013431"}),
    ("beyond-local-display", {"player": "#54", "minAccuracy": "99.0726"}),
    ("beyond-official-display", {"player": "#54", "maxAccuracy": "99.07"}),
    ("precise-upper", {"player": "#54", "maxAccuracy": "99.07259"}),
    ("best-before-range", {"records": "best", "player": "#54", "maxAccuracy": "98"}),
    ("best-ascending", {"records": "best", "player": "#54", "accuracy": "asc", "maxAccuracy": "98"}),
    ("combined", {"minScoreV2": "250", "maxScoreV2": "900", "minSpeed": "1.1", "minAccuracy": "97", "maxAccuracy": "99"}),
    ("name-and-page", {"player": "a", "minAccuracy": "99", "page": "2"}),
    ("zero", {"minAccuracy": "0", "maxAccuracy": "0"}),
    ("negative", {"minAccuracy": "-1", "maxAccuracy": "-0.1"}),
    ("contradictory", {"minAccuracy": "100", "maxAccuracy": "99"}),
    ("invalid-url", {"minAccuracy": "abc", "maxAccuracy": "Infinity"}),
    ("clamped-page", {"maxAccuracy": "99", "page": "999"}),
    ("score-best", {"records": "best", "scoreV2": "asc", "minAccuracy": "99", "maxSpeed": "1"}),
]

def numeric(p, key):
    value = p.get(key)
    if value is None or str(value).strip() == "":
        return None
    try:
        value = Decimal(str(value))
        return value if value.is_finite() else None
    except Exception:
        return None

def expected(params):
    sorts = [(k, params.get(k, default)) for k, default in (("scoreV2", ""), ("accuracy", "desc"), ("speed", "asc"), ("time", "asc"))]
    def compare(a, b):
        for key, direction in sorts:
            if not direction:
                continue
            av = a.get("vidUploadTime") if key == "time" else numeric(a, key)
            bv = b.get("vidUploadTime") if key == "time" else numeric(b, key)
            if av is None or bv is None:
                if av != bv:
                    return 1 if av is None else -1
            elif av != bv:
                return (1 if av > bv else -1) * (1 if direction == "asc" else -1)
        return (a["id"] > b["id"]) - (a["id"] < b["id"])
    pool = sorted(rows, key=cmp_to_key(compare))
    if params.get("records") == "best":
        seen = set()
        selected = []
        for p in pool:
            key = p.get("playerId")
            if key is None or key not in seen:
                selected.append(p)
                seen.add(key)
        pool = selected
    result = []
    for p in pool:
        query = params.get("player", "").strip().lower()
        if query and not (str(p["playerId"]) == str(int(query[1:])) if query.startswith("#") and query[1:].isdigit() else query in p["player"]["name"].lower()):
            continue
        matched = True
        for key, suffix, scale in (("scoreV2", "ScoreV2", 1), ("speed", "Speed", 1), ("accuracy", "Accuracy", 100)):
            bounds = [numeric(params, prefix + suffix) for prefix in ("min", "max")]
            value = numeric(p, key)
            if any(v is not None for v in bounds):
                matched = matched and value is not None and (bounds[0] is None or value * scale >= bounds[0]) and (bounds[1] is None or value * scale <= bounds[1])
        if matched:
            result.append(p["id"])
    return result

output = {"source": raw["url"], "credentials": raw["credentials"], "validCount": len(rows), "method": "Python Decimal from independently fetched necessary public fields; no production functions", "cases": []}
for name, params in cases:
    ids = expected(params)
    output["cases"].append({"name": name, "params": params, "query": urlencode(params), "count": len(ids), "ids": ids})
(root / "expected.json").write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(json.dumps({"cases": len(cases), "counts": {c["name"]: c["count"] for c in output["cases"]}}, ensure_ascii=False))
