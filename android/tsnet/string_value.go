package main

func stringValue(value string) *string {
	if value == "" {
		return nil
	}
	return &value
}
