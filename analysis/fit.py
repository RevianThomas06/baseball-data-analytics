"""Fit next-season hit models and produce the optional comparison in the UI."""
import json
from pathlib import Path

import pandas as pd
from sklearn.linear_model import Lasso, LinearRegression, Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

folder = Path(__file__).parent
stints = pd.read_csv(folder / "stints.csv")
seasons = stints.groupby(["player", "year"], as_index=False)[["ab", "h"]].sum()
features = seasons.assign(year=seasons.year + 1).rename(columns={"ab": "last_ab", "h": "last_hits"})
panel = seasons.merge(features, on=["player", "year"], validate="one_to_one")
panel["last_average"] = panel.last_hits / panel.last_ab
cols = ["last_ab", "last_hits", "last_average"]
train = panel[panel.year < 2019]
test = panel[panel.year == 2019].set_index("player").loc[["B-14","B-32","B-25","B-06","B-08"]]
result = test[["h"]].copy()
for model in (LinearRegression(), Ridge(alpha=4), Lasso(alpha=1.0, max_iter=5000)):
    estimator = make_pipeline(StandardScaler(), model)
    estimator.fit(train[cols], train.h)
    result[type(model).__name__] = estimator.predict(test[cols]).round(2)
print(result.to_string())
rows = result.reset_index().values.tolist()
assert len(train) == 50 and len(rows) == 5
output = "const fitted = " + json.dumps(rows, indent=2) + ";\n"
(folder.parent / "fitted.js").write_text(output)
