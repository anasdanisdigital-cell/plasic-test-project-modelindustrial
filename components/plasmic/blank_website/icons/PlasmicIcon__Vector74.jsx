/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector74Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 20 26"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M7.866 25.467c-.387 0-.774-.194-1.064-.484L.318 17.531c-.484-.58-.387-1.451.097-1.935.58-.484 1.451-.387 1.935.097l5.033 5.903L17.253.789c.29-.677 1.162-.967 1.84-.677.677.29.967 1.161.677 1.839L9.125 24.693c-.194.387-.581.677-1.065.774z"
        }
      ></path>
    </svg>
  );
}

export default Vector74Icon;
/* prettier-ignore-end */
