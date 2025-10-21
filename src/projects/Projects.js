// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";
import Pagination from "@material-ui/lab/Pagination";
import {
  Chip,
  Input,
  List,
  ListItem,
  ListItemText,
  Tooltip,
  Typography,
} from "@material-ui/core";
import { debounce } from "lodash";

import GitlabLintHttpClient from "../GitlabLintHttpClient";
import Loading from "../Loading";
import levelsTheme from "../theme";

const useStyles = makeStyles((theme) => ({
  level: {
    color: theme.palette.secondary.contrastText,
  },
  header: {
    flexFlow: "row wrap",
    textAlign: "center",
    marginBottom: "40px",

    [theme.breakpoints.up("sm")]: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "unset",
    },
  },
  levels: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    "& > *": {
      margin: theme.spacing(0.5),
    },
  },
  pagination: {
    "& > *": {
      marginTop: theme.spacing(2),
      marginBottom: theme.spacing(8),

      "& > ul": {
        [theme.breakpoints.down("xs")]: {
          justifyContent: "center",
        },
      },
    },
  },
  ...levelsTheme,
}));

const Projects = () => {
  const classes = useStyles();

  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const handleChange = (event, value) => {
    setPage(value);
    fetchData({ query: { page: value, q: searchInput } });
  };
  const debouncedSearch = useCallback(
    () => debounce((value) => fetchData({ query: { page, q: value } }), 500),
    [page]
  );
  const handleChangeSearch = (value) => {
    setSearchInput(value);
    debouncedSearch(value);
  };
  const [rows, setData] = useState({});
  const [meta, setMeta] = useState({});
  const fetchData = ({ query }) => {
    GitlabLintHttpClient("GET_ALL", { entity: "projects", query: query })
      .then((data) => {
        setData(data.data);
        setMeta(data.meta);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchData({ query: { page: 1 } });
  }, []);

  if (Object.keys(rows).length === 0 && rows.constructor === Object) {
    return <Loading />;
  }

  return (
    <React.Fragment>
      <div className={classes.header}>
        <Typography variant="h4" paragraph>
          Projects
        </Typography>
        
        <form 
          noValidate 
          autoComplete="off" 
          role="search"
          aria-label="Search projects"
        >
          <Input
            placeholder="Find a project..."
            value={searchInput}
            onChange={(e) => handleChangeSearch(e.target.value)}
            inputProps={{
              'aria-label': 'Search for projects by name',
            }}
          />
        </form>
      </div>
      
      <List aria-label="Projects list">
        {rows.map((row) => {
          return (
            <ListItem
              button
              component={Link}
              to={`/projects/${row.id}`}
              key={row.id}
              aria-label={`View details for project ${row.path_with_namespace}`}
            >
              <ListItemText primary={row.path_with_namespace} />
              
              <div className={classes.levels} aria-label="Project lint levels">
                {Object.keys(row.rules).map((key, index) => {
                  return (
                    <Tooltip key={key} title={key} placement="top-start">
                      <Chip
                        className={`${classes.level} ${classes[key]}`}
                        label={row.rules[key]}
                        size="small"
                        aria-label={`${key} level: ${row.rules[key]} issues`}
                      />
                    </Tooltip>
                  );
                })}
              </div>
            </ListItem>
          );
        })}
      </List>
      
      <div className={classes.pagination}>
        <Pagination
          boundaryCount={2}
          color="primary"
          count={meta.totalOfPages}
          onChange={handleChange}
          page={page}
          siblingCount={2}
          aria-label="Projects pagination"
        />
      </div>
    </React.Fragment>
  );
};

export default Projects;

