/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector58Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 20 47"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M19.398.293v34.993c0 .293 0 .428-.272.608L.408 46.629c-.068.022-.068.022-.09.022H.294V11.68a.74.74 0 0 1 .113-.36c.068-.113.159-.225.25-.27L19.33.338c.045-.023.068-.023.068-.045M19.42 0a.44.44 0 0 0-.226.068L.52 10.78a1.2 1.2 0 0 0-.362.382C.068 11.32 0 11.5 0 11.68v34.926c0 .247.113.383.295.383.045 0 .09 0 .136-.023h.022c.023-.023.068-.023.09-.045l18.719-10.734c.476-.27.476-.54.476-.856V.383c0-.045 0-.09-.023-.158C19.647.09 19.556 0 19.42 0"
        }
      ></path>
    </svg>
  );
}

export default Vector58Icon;
/* prettier-ignore-end */
