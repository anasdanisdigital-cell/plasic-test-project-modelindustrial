/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector26Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 9 5"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.104 4.807c-.045 0-.068-.023-.09-.045-.023-.045-.023-.113.045-.135L8.103.014c.046-.023.114-.023.136.045.023.045.023.112-.045.135L.15 4.807z"
        }
      ></path>
    </svg>
  );
}

export default Vector26Icon;
/* prettier-ignore-end */
