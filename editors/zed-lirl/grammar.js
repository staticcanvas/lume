module.exports = grammar({
  name: 'lirl',

  extras: ($) => [/[ \t\r\n]+/],

  rules: {
    document: ($) => repeat(choice($.token, $.text)),
    token: ($) => seq('{', optional('/'), choice($.style_name, $.token_name), '}'),
    style_name: () => /sp-[a-z0-9-]+(?::[a-z0-9-]+)*/,
    token_name: () => /[a-z][a-z0-9-]*/,
    text: () => /[^{}]+/,
  },
});
