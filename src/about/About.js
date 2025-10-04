// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React from "react";
import { Box, Link, Typography, Divider } from "@material-ui/core";

const About = () => {
  return (
    <Box maxWidth="800px" mx="auto" p={4}>
      <Typography variant="h3" gutterBottom align="center">
        About
      </Typography>
      <Typography variant="body1" gutterBottom align="center">
        An open source gitlab linting utility.
      </Typography>

      <Divider style={{ margin: "24px 0" }} />

      <Box pt={2} pb={2}>
        <Typography variant="h4" gutterBottom>
          Contribute
        </Typography>
        <Typography variant="body1" gutterBottom>
          Fork the repository and send your pull-requests.
        </Typography>
        <Box component="ul" pl={3}>
          <li>
            <span>Frontend: </span>
            <Link
              style={{ margin: "24px 0" }}
              color="secondary"
              target="_blank"
              href="https://github.com/globocom/gitlab-lint-react"
            >
              https://github.com/globocom/gitlab-lint-react
            </Link>
          </li>
          <li>
            <span>Backend: </span>
            <Link
              style={{ margin: "24px 0" }}
              color="secondary"
              target="_blank"
              href="https://github.com/globocom/gitlab-lint"
            >
              https://github.com/globocom/gitlab-lint
            </Link>
          </li>
        </Box>
      </Box>

      <Divider style={{ margin: "24px 0" }} />

      <Box pt={2} pb={2}>
        <Typography variant="h4" gutterBottom>
          License
        </Typography>
        <Typography variant="body1" gutterBottom>
          By contributing to gitlab-lint, you agree that your contributions will
          be licensed under its BSD 3-Clause license.
        </Typography>
      </Box>
    </Box>
  );
};

export default About;
