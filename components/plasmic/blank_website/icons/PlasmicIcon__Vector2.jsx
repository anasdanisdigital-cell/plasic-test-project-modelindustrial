/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector2Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 66 87"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.25 86.056c-.227 0-.25-.27-.25-.36V37.672l1.88-1.08c.227-.135.409-.675.749-1.913.181-.653.476-1.643.612-1.756l17.154-9.834c.113.023.43.585.612.923.362.652.612 1.058.883 1.058.046 0 .091-.023.136-.045L65.672 0v47.866c0 .405-.295.9-.635 1.103L.476 85.989a.44.44 0 0 1-.227.067z"
        }
      ></path>
    </svg>
  );
}

export default Vector2Icon;
/* prettier-ignore-end */
