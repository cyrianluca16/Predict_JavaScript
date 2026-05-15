import * as R from "ramda";

const pickRandom = (list) => R.nth(Math.floor(Math.random() * list.length), list);

const getFollowers = (model, word) => R.propOr([], word, model);

export const generateSentence = (model, startWord, limit = 10) => {
    const iterate = (words) => {
        if (words.length >= limit) return words;
        const next = pickRandom(getFollowers(model, R.last(words)));
        return next ? iterate(R.append(next, words)) : words;
    };
    return R.pipe(R.toLower, Array.of, iterate, R.join(" "))(startWord);
};