import {franc} from 'franc';
import langs from 'langs';
import colors from 'colors';

const langCode = franc(process.argv[2]);
const language = langs.where('3', langCode);

if (langCode === "und") {
    console.log(colors.red("I did not understand the language you typed."));
} else {
    if (!language) {
        console.log(colors.yellow("I did not understand the language you typed."));
    } else {
        console.log(language.name.green);
    }
}