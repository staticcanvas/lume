if exists('b:current_syntax') && b:current_syntax ==# 'lume-lirl'
  finish
endif

" Highlight LIRL only inside Lume content attributes.
syntax region lumeLirlAttribute matchgroup=lumeLirlAttributeName
      \ start=/\<data-lume\%(-title\|\-content\)\?\s*=\s*["']/
      \ end=/["']/ keepend contains=lumeLirlTerminator,lumeLirlToken,lumeLirlBrace

syntax match lumeLirlTerminator /{\/lme}/ contained
syntax match lumeLirlToken /{\/?\%(sp-[a-z0-9-:]\+\|[a-z][a-z0-9-]*\)}/ contained
syntax match lumeLirlBrace /[{}]/ contained

highlight default link lumeLirlAttributeName htmlArg
highlight default link lumeLirlTerminator Special
highlight default link lumeLirlToken Function
highlight default link lumeLirlBrace Delimiter

let b:current_syntax = 'lume-lirl'
