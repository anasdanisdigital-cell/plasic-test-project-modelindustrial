/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector60Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 8 7"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.68 3.856 7.206.097c.385-.225.68-.045.68.383v1.013c0 .427-.295.967-.68 1.17L.68 6.42c-.385.226-.68.046-.68-.38V5.026c0-.428.295-.968.68-1.17"
        }
      ></path>
    </svg>
  );
}

export default Vector60Icon;
/* prettier-ignore-end */
