/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector25Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 23 13"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.104 12.706c-.045 0-.068-.023-.09-.045-.023-.045-.023-.113.045-.135L21.88.013c.046-.022.114-.022.136.045.023.045.023.113-.045.135L.15 12.706z"
        }
      ></path>
    </svg>
  );
}

export default Vector25Icon;
/* prettier-ignore-end */
