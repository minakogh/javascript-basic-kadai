/*
体重：68kg
身長：1.7m
計算式：[体重(kg)]÷[身長(m)×身長(m)]
*/

// 定数の宣言と値の代入
const userWeight = 68;
const userHeight = 1.7;

// BMIの計算（体重 ÷ (身長 * 身長)）
const bmi = userWeight / (userHeight * userHeight);

// コンソールへの出力
console.log(bmi);