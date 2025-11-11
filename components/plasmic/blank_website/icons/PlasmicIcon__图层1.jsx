/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function 图层1Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 22 17"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M3.192 10.99v3.821c0 1.085.898 1.952 1.972 1.942a1.953 1.953 0 0 0 1.942-1.942v-3.553l7.612 2.84a.696.696 0 0 0 .889-.402.6.6 0 0 0 .04-.238v-3.47a2.997 2.997 0 0 0 0-5.836V.692a.69.69 0 0 0-.918-.65l-8.14 3.036H3.998A3.994 3.994 0 0 0 0 7.075c0 1.9 1.343 3.543 3.202 3.915zm13.396-3.915c0 .63-.362 1.209-.94 1.477V5.608c.568.269.94.847.94 1.477zM5.144 15.4a.577.577 0 0 1-.579-.578v-3.75h1.167v3.75c0 .32-.258.578-.578.578zM7.106 4.348l4.72-1.756v8.976l-4.72-1.756V4.35zm7.168 8.129-1.074-.403V2.076l1.074-.403zM3.987 4.452h1.745v5.247H3.987a2.62 2.62 0 0 1-2.613-2.634 2.616 2.616 0 0 1 2.613-2.613m17.321 3.315H19.16a.692.692 0 0 1 0-1.384h2.148a.692.692 0 0 1 0 1.384m-2.892 1.787 1.518 1.518a.686.686 0 1 1-.97.971l-1.519-1.518a.686.686 0 1 1 .971-.971m1.518-6.476-1.518 1.518a.686.686 0 1 1-.97-.97l1.517-1.519a.686.686 0 1 1 .971.97z"
        }
      ></path>
    </svg>
  );
}

export default 图层1Icon;
/* prettier-ignore-end */
