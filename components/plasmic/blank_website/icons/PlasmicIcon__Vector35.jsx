/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector35Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 4 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.104 2.174c-.045 0-.068-.023-.09-.045-.023-.045-.023-.113.045-.135L3.503.014c.046-.023.114-.023.136.044.023.046.023.113-.045.136L.15 2.174c-.023-.023-.046 0-.046 0"
        }
      ></path>
    </svg>
  );
}

export default Vector35Icon;
/* prettier-ignore-end */
