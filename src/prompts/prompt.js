import chalk from "chalk";

const mainPrompt = [
    {
        name: "select",
        description: chalk.yellow(
            "Escolha o app que queres usar: (1) QRCode - (2) Gerador de senha"
        ),
        pattern: /^[1-2]+$/,
        message: chalk.red(
            "Escolha apenas entre 1 e 2"
        ),
        required: true,
    },
];

export default mainPrompt;