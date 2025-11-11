/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function GroupIcon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 18 17"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "m16.794 15.722-4.124-4.217a.6.6 0 0 0-.227-.155 7.12 7.12 0 0 0 1.413-4.278C13.856 3.165 10.753 0 6.928 0 3.103-.01 0 3.155 0 7.062s3.103 7.072 6.928 7.072a6.84 6.84 0 0 0 4.577-1.763.6.6 0 0 0 .134.186l4.124 4.216a.72.72 0 0 0 1.03 0 .747.747 0 0 0 0-1.051zM6.928 13.02c-3.217 0-5.835-2.67-5.835-5.96 0-3.288 2.608-5.958 5.835-5.958s5.835 2.67 5.835 5.959-2.608 5.959-5.835 5.959"
        }
        opacity={".85"}
      ></path>
    </svg>
  );
}

export default GroupIcon;
/* prettier-ignore-end */
