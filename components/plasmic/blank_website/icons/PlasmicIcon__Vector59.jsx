/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector59Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 21 13"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M21.007 1.13c-.068-.224-.272-.292-.499-.157L1.836 11.685c-.136.09-.272.225-.363.383L0 11.213c.09-.158.227-.315.363-.383L19.035.118c.295-.157.77-.157 1.043 0l.43.248c.25.157.453.472.499.765z"
        }
      ></path>
    </svg>
  );
}

export default Vector59Icon;
/* prettier-ignore-end */
