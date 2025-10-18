// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import useFetch from "../hooks/useFetch";
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  Typography,
} from "@material-ui/core";

import Loading from "../Loading";
import levelsStyle from "../theme";

const useStyles = makeStyles((theme) => ({
  root: {
    minWidth: 275,
  },
  title: {
    fontSize: 14,
  },
  level: {
    color: theme.palette.secondary.contrastText,
  },
  ...levelsStyle,
}));

const Levels = () => {
  const classes = useStyles();

  const { data: rows, loading } = useFetch({
    method: "GET_ALL",
    entity: "levels",
  });

  if (loading) {
    return <Loading />;
  }

  return (
    <React.Fragment>
      <Typography variant="h4" paragraph>
        Levels
      </Typography>
      <Grid container spacing={4}>
        {rows.map((level) => {
          return (
            <Grid item key={level.id} xs={12} sm={6} md={4}>
              <Card className={classes.root}>
                <CardHeader
                  className={`${classes.level} ${classes[level.id]}`}
                  title={level.name}
                />
                <CardContent>
                  <Typography variant="h5" component="h2">
                    {level.total}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </React.Fragment>
  );
};

export default Levels;
