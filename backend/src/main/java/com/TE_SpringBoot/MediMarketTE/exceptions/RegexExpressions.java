package com.TE_SpringBoot.MediMarketTE.exceptions;

public class RegexExpressions {
    public static final String PHONE_NUMBER = "(\\+\\d{1,3})(\\d{9})$";
    public static final String EMAIL = "^([\\w\\.\\-]+)@([\\w\\-]+)((\\.(\\w){2,3})+)$";
    public static final String DATE = "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}$\n";
}
