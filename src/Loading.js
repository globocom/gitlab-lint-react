// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React from "react";
import "./index.css";
import {
  CircularProgress,
  List,
  ListItem,
  ListItemText,
} from "@material-ui/core";

const Loading = () => (
  <div className="containerLoading">
    <List>
      <ListItem>
        <div className="containerSpinner">
          <CircularProgress disableShrink />
          <ListItemText primary="Loading..." />
        </div>
      </ListItem>
    </List>
  </div>
);

export default Loading;
