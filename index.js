import {franc} from 'franc';
import langs from 'langs';
import colors from 'colors';

const langCode = franc(process.argv[2]);

if (langCode === "und") {
    console.log(colors.red("I did not understand the language you typed."));
} else {
    const language = langs.where('3', langCode);

    if (!language) {
        console.log(colors.yellow(`I could not find a name for code: ${langCode}`));
    } else {
        console.log(language.name.green);
    }
}