// Modified from https://github.com/chakra-ui/zag
// MIT License
// Changes from Qualcomm Technologies, Inc. are provided under the following license:
// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {createProps, createSplitProps} from "@qualcomm-ui/utils/object"

import type {DatePickerApiProps} from "./date-picker.types"

const datePickerProps: (keyof DatePickerApiProps)[] =
  createProps<DatePickerApiProps>()(
    "closeOnSelect",
    "defaultFocusedDate",
    "defaultOpen",
    "defaultValue",
    "dir",
    "disabled",
    "focusedDate",
    "format",
    "form",
    "getRootNode",
    "id",
    "ids",
    "invalid",
    "locale",
    "loopFocus",
    "max",
    "min",
    "name",
    "onFocusChange",
    "onFocusOutside",
    "onInteractOutside",
    "onOpenChange",
    "onPointerDownOutside",
    "onValueChange",
    "onViewChange",
    "open",
    "placeholder",
    "positioning",
    "readOnly",
    "required",
    "value",
    "view",
  )

export const splitDatePickerProps: <Props extends DatePickerApiProps>(
  props: Props,
) => [DatePickerApiProps, Omit<Props, keyof DatePickerApiProps>] =
  createSplitProps<DatePickerApiProps>(datePickerProps)
