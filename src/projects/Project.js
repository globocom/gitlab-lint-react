// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import {
  Box,
  Breadcrumbs,
  Divider,
  Link,
  List,
  ListItem,
  Typography,
} from "@material-ui/core";
import Loading from "../Loading";
import useFetch from "../hooks/useFetch";

import RuleTitle from "../rules/RuleTitle";
import ProjectTitle from "./ProjectTitle";

const Project = () => {
  const { id } = useParams();
  const {
    data: rows,
    loading,
    error,
  } = useFetch({
    method: "GET_ONE",
    entity: "projects",
    id,
  });

  if (loading) {
    return <Loading />;
  }

  if (error) {
    let messageTitle = "Error";
    if (error.status === 404) {
      messageTitle = "Project not found";
    }
  }

  return (
    <React.Fragment>
      <Breadcrumbs aria-label="breadcrumb">
        <Link component={RouterLink} color="inherit" to="/projects">
          Projects
        </Link>
        <Typography color="textPrimary">
          {rows.project.name_with_namespace}
        </Typography>
      </Breadcrumbs>

      <Box pt={2} pb={2}>
        <Divider />
      </Box>

      <ProjectTitle project={rows.project} />
      <p>{rows.project.description}</p>

      <p>
        <strong>URL</strong>:{" "}
        <Link color="secondary" target="_blank" href={rows.project.web_url}>
          {rows.project.web_url}
        </Link>
      </p>
      <p>
        <strong>Clone with SSH</strong>: {rows.project.ssh_url_to_repo}
      </p>
      <p>
        <strong>Clone with HTTPS</strong>: {rows.project.http_url_to_repo}
      </p>

      <Box pt={2} pb={2}>
        <Divider />
      </Box>

      <Typography variant="h6" paragraph>
        This repository in the gitlab trigger {rows.rules.length} rules:
      </Typography>
      <List>
        {rows.rules.map((rule) => {
          return (
            <ListItem
              key={rule.ruleId}
              button
              component={RouterLink}
              to={`/rules/${rule.ruleId}`}
            >
              <RuleTitle rule={rule} size="small" />
            </ListItem>
          );
        })}
      </List>
    </React.Fragment>
  );
};

export default Project;
