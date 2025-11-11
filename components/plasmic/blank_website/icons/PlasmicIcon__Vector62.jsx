/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector62Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 26 62"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.408 61.391c-.023.023-.068.023-.09.045H.294c-.046.023-.068.023-.114.023-.158 0-.181-.18-.181-.293V15.19c0-.18.068-.382.181-.585.114-.18.25-.36.408-.45L25.176.068A.43.43 0 0 1 25.38 0c.046 0 .136 0 .159.158 0 .045.023.09.023.135v45.975c0 .428 0 .675-.522.968z"
        }
      ></path>
    </svg>
  );
}

export default Vector62Icon;
/* prettier-ignore-end */
