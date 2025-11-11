/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Group18Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 3 2"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M2.287 0v.762c-.457.23-.915.382-1.296.534A7 7 0 0 1 0 1.601V.84C.229.762.61.686.991.534A9 9 0 0 0 2.287 0"
        }
      ></path>
    </svg>
  );
}

export default Group18Icon;
/* prettier-ignore-end */
