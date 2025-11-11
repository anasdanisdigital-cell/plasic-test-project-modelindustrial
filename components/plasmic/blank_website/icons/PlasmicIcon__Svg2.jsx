/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Svg2Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 20 20"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M10 .313C4.65.313.312 4.65.312 10S4.65 19.688 10 19.688 19.688 15.35 19.688 10 15.35.312 10 .312zm0 1.875A7.81 7.81 0 0 1 17.813 10 7.81 7.81 0 0 1 10 17.813 7.81 7.81 0 0 1 2.187 10 7.81 7.81 0 0 1 10 2.187zm5.477 5.088-.88-.887a.47.47 0 0 0-.663-.003l-5.522 5.477L6.076 9.51a.47.47 0 0 0-.663-.003l-.887.88a.47.47 0 0 0-.003.663l3.546 3.575c.183.184.48.185.663.003l6.742-6.688a.47.47 0 0 0 .003-.663z"
        }
      ></path>
    </svg>
  );
}

export default Svg2Icon;
/* prettier-ignore-end */
