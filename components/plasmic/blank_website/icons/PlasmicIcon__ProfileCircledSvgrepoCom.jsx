/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function ProfileCircledSvgrepoComIcon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 44 44"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        stroke={"currentColor"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
        strokeWidth={"2"}
        d={
          "M22 3.666c-10.126 0-18.334 8.208-18.334 18.333s8.208 18.334 18.333 18.334 18.334-8.209 18.334-18.334S32.124 3.666 21.999 3.666z"
        }
      ></path>

      <path
        stroke={"currentColor"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
        strokeWidth={"2"}
        d={
          "M7.83 33.633s4.087-5.217 14.17-5.217 14.17 5.217 14.17 5.217M22 22a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11"
        }
      ></path>
    </svg>
  );
}

export default ProfileCircledSvgrepoComIcon;
/* prettier-ignore-end */
