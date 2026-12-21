# <picture><source media="(prefers-color-scheme: dark)" srcset="docs/baseball.svg"><img width="40" height="40" alt="" align="absmiddle" src="docs/baseball-on-light.svg"></picture> Baseball Data Analytics

Explore seven seasons of synthetic team data. Combine batting stints correctly, compare defensive positions and evaluate three regression models on the same five observations.

[![Diamond Index running in a browser](docs/preview.jpg)](docs/preview.jpg)

## Run the demo

Download and extract the project. Open [index.html](index.html) in a modern browser. The default demo works offline without a build or sign-in. **Reset demo** restores the fictional data and clears edits in this tab.

1. Change the season or the minimum at-bat threshold. The 2019 team total is 1,044 hits in 4,000 at bats, giving a .261 batting average.
2. Switch **Fielding** between the infield, outfield and battery. The diagram identifies the position codes.
3. Open **Models** and switch the source from the portfolio example to **Fitted with Python**. Compare mean absolute error and root mean squared error.

## How it works

The 77 source rows contain one two-stint player in each season. Grouping by player and year produces 70 player-seasons. The chart and tests check the team rate against total hits divided by total at bats. The Python models use last season’s at bats, hits and batting average. Feature scaling is fit on 50 training rows from 2014–2018. Five selected players from 2019 provide a common holdout. The small sample supports a worked example only.

The [stint table](analysis/stints.csv) is the input for [the regression script](analysis/fit.py). Regenerate `fitted.js` with the commands below. The static portfolio gallery has its own worked values, clearly labelled in the selector.

```sh
python -m pip install -r analysis/requirements.txt
python analysis/fit.py
```

For an optional local Spark installation with Java, run `spark-submit analysis/aggregate_spark.py` to repeat the weighted aggregation. A distributed deployment must make the CSV accessible to every executor. The browser and Python regressions run independently of Spark.

## Source and tests

[engine.js](engine.js) contains the domain logic and fixtures. [app.js](app.js) handles the workflow. [view.js](view.js) contains the interface helpers, and [styles.css](styles.css) controls the responsive layout.

Run `node --test` from this directory using Node.js 18 or newer. The [tests](test/workflow.test.cjs) use the built-in runner and need no package install.

## Portfolio gallery

The preview above is captured from this implementation. The three original design examples below are described in the [full portfolio case study](docs/case-study.md).

| Batting trends | Fielding roles | Regression review |
| --- | --- | --- |
| [![Batting trends](docs/baseball.jpg)](docs/baseball.jpg) | [![Fielding roles](docs/baseball-fielding-roles.jpg)](docs/baseball-fielding-roles.jpg) | [![Regression review](docs/baseball-regression-review.jpg)](docs/baseball-regression-review.jpg) |
