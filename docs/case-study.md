# Baseball Data Analytics

[Open the runnable demo guide](../README.md)

> This case study describes the original portfolio work. The accompanying code is a new implementation with fictional data. The images below are the original illustrative designs.

**Compare player performance across seasons**

I processed batting, fielding and Hall of Fame records in Databricks with PySpark. I used historical summaries to explore player performance and compared linear, ridge and lasso regression approaches.

Databricks · PySpark · Python · Regression

## How do batting and fielding patterns change across seasons?

Studying how batting and fielding patterns change across seasons.

## Project tour

Illustrative screens with sample data.

### Batting trends

In the fictional final season, 1,044 hits across 4,000 at bats produce a .261 batting average. The line expresses hits per 1,000 at bats.

[![Batting trends](baseball.jpg)](baseball.jpg)

### Fielding roles

The diamond connects position codes to the fielding table. Differences in opportunities matter when comparing putouts, assists and errors.

[![Fielding roles](baseball-fielding-roles.jpg)](baseball-fielding-roles.jpg)

### Regression review

Five illustrative observations show actual hit counts beside linear, ridge and lasso predictions. The error summary uses the same rows for all three methods.

[![Regression review](baseball-regression-review.jpg)](baseball-regression-review.jpg)

## Choosing the unit of analysis

I used Databricks and PySpark to explore historical batting, fielding and Hall of Fame records. A player can appear in multiple rows during a season, especially after a team change. Before comparing years, the important question is whether a row describes a player, a team stint or a position.

## Calculating a fair comparison

Batting average depends on opportunities. Summing hits and at bats before dividing gives a different result from averaging several stint-level rates. For fielding, I kept the position visible so a reader could understand why two players might have very different counts even with similar playing time.

## Exploring regression

I compared linear, ridge and lasso regression. Ordinary linear regression provides a reference. Ridge shrinks coefficients, which can help when explanatory variables move together. Lasso can reduce some coefficients to zero. The comparison is meaningful only if the models are evaluated on the same observations.

## How to interpret the gallery

The five worked rows demonstrate mean absolute error by averaging the size of each prediction miss. The example shows how to read the metric. Its values are synthetic and do not establish which model performed best on the original historical dataset. The next check would be performance on later seasons.
