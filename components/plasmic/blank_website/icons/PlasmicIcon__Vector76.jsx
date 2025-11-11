/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector76Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 25 15"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M3.612 2.059c-4.803 2.744-4.803 7.243-.076 9.988s12.504 2.745 17.308 0c4.803-2.745 4.803-7.244.076-9.988-4.804-2.745-12.504-2.745-17.308 0"
        }
      ></path>
    </svg>
  );
}

export default Vector76Icon;
/* prettier-ignore-end */
