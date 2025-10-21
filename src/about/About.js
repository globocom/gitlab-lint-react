// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React from "react";
import { Box, Link, Typography } from "@material-ui/core";

const About = () => {
  return (
    <article>
      <Typography variant="h3" gutterBottom component="h1">
        About
      </Typography>
      <Typography variant="body1" gutterBottom>
        An open source gitlab linting utility.
      </Typography>

      <Box pt={2} pb={2} component="section" aria-labelledby="contribute-heading">
        <Typography variant="h4" gutterBottom id="contribute-heading" component="h2">
          Contribute
        </Typography>
        <Typography variant="body1">
          Fork the repository and send your pull-requests.
        </Typography>
        <ul>
          <li>
            <span>Frontend: </span>
            <Link
              color="secondary"
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/globocom/gitlab-lint-react"
              aria-label="Frontend repository on GitHub (opens in new tab)"
            >
              https://github.com/globocom/gitlab-lint-react
            </Link>
          </li>
          <li>
            <span>Backend: </span>
            <Link
              color="secondary"
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/globocom/gitlab-lint"
              aria-label="Backend repository on GitHub (opens in new tab)"
            >
              https://github.com/globocom/gitlab-lint
            </Link>
          </li>
        </ul>
      </Box>

      <Box pt={2} pb={2} component="section" aria-labelledby="license-heading">
        <Typography variant="h4" gutterBottom id="license-heading" component="h2">
          License
        </Typography>
        <Typography variant="body1" gutterBottom>
          By contributing to gitlab-lint, you agree that your contributions will
          be licensed under its BSD 3-Clause license.
        </Typography>
      </Box>
    </article>
  );
};

export default About;

