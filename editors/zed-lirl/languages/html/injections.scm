((attribute
    (attribute_name) @lume.attribute
    (quoted_attribute_value
      (attribute_value) @injection.content))
  (#match? @lume.attribute "^data-lume(-title|-content)?$")
  (#set! injection.language "lirl"))
