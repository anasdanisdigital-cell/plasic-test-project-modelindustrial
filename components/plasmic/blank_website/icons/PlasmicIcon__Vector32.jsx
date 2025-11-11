/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector32Icon(props) {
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
          "M.104 4.807c-.045 0-.068-.023-.09-.045-.023-.045-.023-.113.045-.135L8.104.013c.045-.022.113-.022.136.045.022.045.022.113-.046.135L.15 4.784c-.023.023-.046.023-.046.023"
        }
      ></path>
    </svg>
  );
}

export default Vector32Icon;
/* prettier-ignore-end */
