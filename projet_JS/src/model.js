import * as R from "ramda";

const toPairs = R.aperture(2);

const addPair = (model, [current, next]) =>
    R.over(R.lensProp(current), R.pipe(R.defaultTo([]), R.append(next)), model);

export const buildModel = R.pipe(toPairs, R.reduce(addPair, {}));