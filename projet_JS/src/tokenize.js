import * as R from "ramda";

export const tokenize = R.pipe(
    R.toLower,
    R.replace(/['']/g, "'"),
    R.replace(/[,.]/g, ""),
    R.split(/\s+/),
    R.filter(R.complement(R.isEmpty))
);