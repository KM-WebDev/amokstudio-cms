import { Autocomplete, Box, Card, Flex, Stack, Text } from "@sanity/ui";
import * as Icons from "lucide-react";
import React, { useState } from "react";
import { StringInputProps, set, unset } from "sanity";

type IconOption = {
    value: string
    icon?: React.ComponentType
}

// Cache icon names outside component to avoid recalculating on every render
const iconNames = Object.keys(Icons).filter((key) => {
    console.log("AAAAAAAAAAAA")
    const value = Icons[key as keyof typeof Icons];
    return (
        typeof value === "object" && value !== null && "displayName" in value
    );
});

export const IconPicker = (props: StringInputProps) => {
    const { value, onChange } = props;
    const [query, setQuery] = useState("");
    const uniqueId = React.useId();

    let filteredIcons;

    if (!query) {
        filteredIcons = iconNames.slice(0, 50);
    } else {
        filteredIcons = getTopIconsStartingWith(query, 50);
    }

    const handleChange = (iconName: string) => {
        onChange(iconName ? set(iconName) : unset());
    };

    const handleQueryChange = (q: string | null) => {
        setQuery(q || "");
    };

    const IconComponent = value && (Icons[value as keyof typeof Icons] as any);
    return (
        <Stack space={3}>
            <Flex gap={3} align="center">
                <Box flex={1}>
                    <Autocomplete<IconOption>
                        id={uniqueId}
                        fontSize={2}
                        options={filteredIcons.map((name) => ({ value: name, icon: Icons[name as keyof typeof Icons] as any }))}
                        placeholder="Wyszukaj ikonę..."
                        value={value || ""}
                        renderOption={(option) => {
                            const Icon = option.icon;

                            return (
                                <Card padding={3} radius={2} tone="inherit">
                                    <Flex align="center" gap={2}>
                                        {Icon ? (
                                                <Icon />
                                        ) : null}
                                        <Text>{option.value}</Text>
                                    </Flex>
                                </Card>
                            )
                        }}
                        onChange={handleChange}
                        onQueryChange={handleQueryChange}
                    />
                </Box>
                {IconComponent && (
                    <Card padding={2} border>
                        <IconComponent size={24} />
                    </Card>
                )}
            </Flex>
        </Stack>
    );
};

function getTopIconsStartingWith(filter: string, max: number): string[] {
    var result = new Array<string>(max);

    filter = filter.toLowerCase();

    let index = 0;
    let filtered_index = 0;
    while (filtered_index < max && index < iconNames.length) {
        const name = iconNames[index];
        if (name.toLowerCase().startsWith(filter)) {
            result[filtered_index] = name;
            filtered_index++;
        }
        index++;
    }
    return result.slice(0, filtered_index);
}
