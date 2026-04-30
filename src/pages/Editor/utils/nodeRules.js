import {
  SUPPORTED_SECTION_TAGS,
  SUPPORTED_ELEMENT_TAGS,
  RESTRICTED_RULES,
  PARENT_ONLY,
} from "../editorConstants";

export function isSectionTag(tag) {
  return SUPPORTED_SECTION_TAGS.includes(tag);
}

export function isElementTag(tag) {
  return SUPPORTED_ELEMENT_TAGS.includes(tag);
}

export function isSupportedTag(tag) {
  return isSectionTag(tag) || isElementTag(tag);
}

export function isAllowedChild(parentTag, childTag) {
  if (!parentTag) return true;

  const allowedChildren = RESTRICTED_RULES[parentTag];
  if (!allowedChildren) return true;

  return allowedChildren.includes(childTag);
}

export function isAllowedParent(childTag, parentTag) {
  const allowedParents = PARENT_ONLY[childTag];
  if (!allowedParents) return true;

  return allowedParents.includes(parentTag);
}
