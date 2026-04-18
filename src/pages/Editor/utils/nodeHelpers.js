export function isSectionTag(tag) {
  return SUPPORTED_SECTION_TAGS.includes(tag)
}

export function isElementTag(tag) {
  return SUPPORTED_ELEMENT_TAGS.includes(tag)
}

export function isSupportedTag(tag) {
  return isSectionTag(tag) || isElementTag(tag)
}

export function getNodeType(tag) {
  if (isSectionTag(tag)) return "section"
  if (isElementTag(tag)) return "element"
  return null
}

export function isAllowedChild(parentTag, childTag) {
  const allowed = RESTRICTED_RULES[parentTag]
  if (!allowed) return true
  return allowed.includes(childTag)
}

export function isAllowedParent(childTag, parentTag) {
  const allowedParents = PARENT_ONLY[childTag]
  if (!allowedParents) return true
  return allowedParents.includes(parentTag)
}
