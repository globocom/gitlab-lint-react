// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React from "react";

import {
  CircularProgress,
  List,
  ListItem,
  ListItemText,
} from "@material-ui/core";

const Loading = () => (
  <div role="status" aria-live="polite">
    <List>
      <ListItem>
        <CircularProgress 
          disableShrink 
          aria-label="Loading content"
        />
        <ListItemText inset primary="Loading..." />
      </ListItem>
    </List>
  </div>
);

export default Loading;

