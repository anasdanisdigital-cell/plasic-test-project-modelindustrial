/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector63Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 26 28"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M25.562.315v12.107L0 27.072V15.19c0-.18.068-.382.181-.585.114-.18.25-.36.408-.45L25.176.068A.43.43 0 0 1 25.38 0c.046 0 .136 0 .159.158.023.045.023.112.023.157"
        }
      ></path>
    </svg>
  );
}

export default Vector63Icon;
/* prettier-ignore-end */
