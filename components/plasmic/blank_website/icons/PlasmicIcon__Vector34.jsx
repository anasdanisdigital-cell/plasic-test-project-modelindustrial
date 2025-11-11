/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector34Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 8 5"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.104 4.154c-.045 0-.068-.022-.09-.045-.023-.045-.023-.112.045-.135L6.97.014c.046-.023.114-.023.136.044.023.045.023.113-.045.135L.172 4.132c-.022.022-.045.022-.068.022"
        }
      ></path>
    </svg>
  );
}

export default Vector34Icon;
/* prettier-ignore-end */
