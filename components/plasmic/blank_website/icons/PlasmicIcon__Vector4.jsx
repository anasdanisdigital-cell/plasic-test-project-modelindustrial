/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector4Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 68 44"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.68 43.5c-.363-.202-.68-.742-.68-1.192v-3.893c0-.45.317-.99.702-1.215L65.241.18c.385-.225 1.02-.247 1.382-.022.363.202.68.743.657 1.193v3.893c0 .45-.317.99-.702 1.215L2.062 43.48c-.408.224-1.02.224-1.382.022z"
        }
      ></path>
    </svg>
  );
}

export default Vector4Icon;
/* prettier-ignore-end */
