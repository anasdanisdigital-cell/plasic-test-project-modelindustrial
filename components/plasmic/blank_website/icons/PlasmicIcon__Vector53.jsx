/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector53Icon(props) {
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
          "M19.398.292v34.994c0 .293 0 .428-.317.608L.363 46.629c-.023 0-.023.022-.046.022H.295V11.68a.74.74 0 0 1 .113-.36c.068-.113.159-.226.25-.27L19.33.36q.034-.068.068-.068M19.42 0a.44.44 0 0 0-.227.067L.52 10.78a1.2 1.2 0 0 0-.362.383 1.06 1.06 0 0 0-.159.518v34.926c0 .247.113.383.295.383.045 0 .09 0 .136-.023h.022c.023-.023.068-.023.09-.045l18.719-10.734c.476-.27.476-.54.476-.856V.382c0-.044 0-.09-.023-.157C19.647.09 19.556 0 19.421 0z"
        }
      ></path>
    </svg>
  );
}

export default Vector53Icon;
/* prettier-ignore-end */
