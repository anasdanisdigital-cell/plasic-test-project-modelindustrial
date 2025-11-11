/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector33Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 5 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.104 2.826c-.045 0-.068-.022-.09-.045-.023-.045-.023-.112.045-.135l4.6-2.633c.045-.022.113-.022.136.045.023.045.023.113-.045.135L.15 2.826H.103z"
        }
      ></path>
    </svg>
  );
}

export default Vector33Icon;
/* prettier-ignore-end */
