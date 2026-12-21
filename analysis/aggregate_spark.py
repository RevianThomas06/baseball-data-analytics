"""Run with spark-submit analysis/aggregate_spark.py from the project directory."""
from pathlib import Path
from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.appName("Diamond Index").getOrCreate()
source = str(Path(__file__).with_name("stints.csv"))
stints = spark.read.option("header", True).schema(
    "year int, player string, stint int, ab int, h int"
).csv(source)
players = stints.groupBy("year", "player").agg(F.sum("ab").alias("ab"), F.sum("h").alias("h"))
teams = players.groupBy("year").agg(F.sum("ab").alias("ab"), F.sum("h").alias("hits"))
teams.withColumn("average", F.round(F.col("hits") / F.col("ab"), 3)).orderBy("year").show()
spark.stop()
