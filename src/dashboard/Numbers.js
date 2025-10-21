// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Card, CardContent, Grid, Typography } from "@material-ui/core";

const useStyles = makeStyles({
  root: {
    minWidth: 275,
  },
  title: {
    fontSize: 14,
  },
});

const Numbers = ({ rows }) => {
  const classes = useStyles();

  return (
    <section aria-labelledby="numbers-heading">
      <Typography variant="h4" component="h1" id="numbers-heading" gutterBottom>
        Numbers
      </Typography>
      
      <Grid container spacing={4} aria-label="Statistics cards">
        <Grid item xs={12} sm={6} md={4}>
          <Card 
            className={classes.root}
            aria-label={`Registered Rules: ${rows.registeredRulesCount}`}
          >
            <CardContent>
              <Typography
                className={classes.title}
                color="textSecondary"
                gutterBottom
                component="h2"
              >
                Registered Rules
              </Typography>
              <Typography variant="h5" component="p">
                {rows.registeredRulesCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={4}>
          <Card 
            className={classes.root}
            aria-label={`Rules detected: ${rows.rulesCount}`}
          >
            <CardContent>
              <Typography
                className={classes.title}
                color="textSecondary"
                gutterBottom
                component="h2"
              >
                Rules detected
              </Typography>
              <Typography variant="h5" component="p">
                {rows.rulesCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={4}>
          <Card 
            className={classes.root}
            aria-label={`Number of Projects: ${rows.gitlabProjectsCount}`}
          >
            <CardContent>
              <Typography
                className={classes.title}
                color="textSecondary"
                gutterBottom
                component="h2"
              >
                Number of Projects
              </Typography>
              <Typography variant="h5" component="p">
                {rows.gitlabProjectsCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={4}>
          <Card 
            className={classes.root}
            aria-label={`Projects with some rule: ${rows.projectsCount}`}
          >
            <CardContent>
              <Typography
                className={classes.title}
                color="textSecondary"
                gutterBottom
                component="h2"
              >
                Projects with some rule
              </Typography>
              <Typography variant="h5" component="p">
                {rows.projectsCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </section>
  );
};

export default Numbers;

