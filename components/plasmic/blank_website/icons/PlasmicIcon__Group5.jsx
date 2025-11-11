/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Group5Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 28 16"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M27.646 1.474c-.09-.293-.34-.383-.657-.203L2.425 15.36a1.33 1.33 0 0 0-.476.518L0 14.774a1.5 1.5 0 0 1 .476-.518L25.04.17c.386-.225.998-.225 1.383 0l.566.315c.317.18.59.585.657.99z"
        }
        opacity={".6"}
      ></path>
    </svg>
  );
}

export default Group5Icon;
/* prettier-ignore-end */
