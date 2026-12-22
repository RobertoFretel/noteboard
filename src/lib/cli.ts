const tty = process.stdout.isTTY === true;

function paint(code: string): (text: string) => string {
  return (text: string) => (tty ? `\x1b[${code}m${text}\x1b[0m` : text);
}

export const c = {
  bold: paint("1"),
  dim: paint("2"),
  red: paint("31"),
  green: paint("32"),
  yellow: paint("33"),
  cyan: paint("36"),
};

/**
 * Sovrascrive la riga corrente con un nuovo messaggio (in TTY).
 * Fuori da TTY (pipe, log, CI) degrada a console.log normale.
 */
export function setStatus(message: string): void {
  if (!tty) {
    console.log(message);
    return;
  }
  process.stdout.write(`\r\x1b[K${message}`);
}