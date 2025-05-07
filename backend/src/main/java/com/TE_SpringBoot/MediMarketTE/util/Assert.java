package com.TE_SpringBoot.MediMarketTE.util;

import java.util.regex.Pattern;

public interface Assert {
    static void assertNotNull(Object value) throws Exception {
        if (value == null)
            throw new Exception("Null");
    }

    static void assertRegex(String value, String regex) throws Exception {
        if (value == null || !Pattern.compile(regex).matcher(value).matches())
            throw new Exception("enter a valid field");
    }

}