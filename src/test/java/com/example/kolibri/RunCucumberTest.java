package com.example.kolibri;

import org.junit.platform.suite.api.IncludeEngines;
import org.junit.platform.suite.api.SelectPackages;
import org.junit.platform.suite.api.Suite;

/**
 * Einstiegspunkt für den Cucumber-Lauf über JUnit Platform. Das Paket
 * {@code com.example.kolibri} enthält unter {@code features} die Gherkin-Dateien
 * und in {@code steps} die Step-Definitionen (Glue).
 *
 * Ausgeführt mit {@code mvn test} bzw. {@code ./mvnw test}.
 */
@Suite
@IncludeEngines("cucumber")
@SelectPackages("com.example.kolibri")
public class RunCucumberTest {
}
