// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Card, CardContent, Grid, Typography } from "@material-ui/core";

import PieChart from "../PieChart";

const useStyles = makeStyles({
  root: {
    minWidth: 275,
  },
  title: {
    fontSize: 14,
  },
  pieChart: {
    fontSize: 13,
    height: 160,
  },
});

const Stats = ({ rows }) => {
  const classes = useStyles();

  if (!rows.levelsCount) {
    return null;
  }

  const noRuleTriggered = rows.gitlabProjectsCount - rows.projectsCount;
  const projects = [
    { name: "no rule triggered", value: noRuleTriggered },
    { name: "triggered some rule", value: rows.projectsCount },
  ];

  const levels = Object.keys(rows.levelsCount).map((key) => {
    return { name: key, value: rows.levelsCount[key] };
  });

  return (
    <section aria-labelledby="stats-heading">
      <Typography variant="h4" component="h1" id="stats-heading" gutterBottom>
        Stats
      </Typography>
      
      <Grid container spacing={4} aria-label="Statistics charts">
        <Grid item xs={12} sm={6} md={4}>
          <Card 
            className={classes.root}
            aria-label="Levels distribution chart"
          >
            <CardContent>
              <Typography
                className={classes.title}
                color="textSecondary"
                gutterBottom
                component="h2"
              >
                Levels
              </Typography>
              <figure className={classes.pieChart}>
                <PieChart data={levels} outerRadius={50} />
                <figcaption style={{ position: 'absolute', left: '-10000px' }}>
                  Distribution of lint levels across projects
                </figcaption>
              </figure>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={4}>
          <Card 
            className={classes.root}
            aria-label="Projects distribution chart"
          >
            <CardContent>
              <Typography
                className={classes.title}
                color="textSecondary"
                gutterBottom
                component="h2"
              >
                Projects
              </Typography>
              <figure className={classes.pieChart}>
                <PieChart data={projects} outerRadius={50} />
                <figcaption style={{ position: 'absolute', left: '-10000px' }}>
                  Distribution of projects with and without triggered rules
                </figcaption>
              </figure>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </section>
  );
};

export default Stats;

