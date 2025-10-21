// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <article role="alert" aria-live="assertive">
    <h1>Oops! That page can't be found.</h1>
    <p>
      It looks like nothing was found at this location. Maybe try one of the
      links in the menu or press back to go to the previous page.
    </p>
    <Link to="/" aria-label="Return to home page">
      Go to Home
    </Link>
  </article>
);

export default NotFound;

