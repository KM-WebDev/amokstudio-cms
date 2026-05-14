import { Autocomplete, Box, Card, Flex, Stack, Text } from "@sanity/ui";
import * as Icons from "lucide-react";
import { ImageIcon, } from "lucide-react";
import React, { useMemo, useState } from "react";
import { StringInputProps, set, unset } from "sanity";

type MyOption = {
    value: string
    icon?: React.ComponentType
}



// Cache icon names outside component to avoid recalculating on every render
const iconNames = Object.keys(Icons).filter((key) => {
    const value = Icons[key as keyof typeof Icons];
    return (
        typeof value === "object" && value !== null && "displayName" in value
    );
});

export const IconPicker = (props: StringInputProps) => {
    const { value, onChange } = props;
    const [query, setQuery] = useState("");
    const uniqueId = React.useId();

    // Filter icons based on search query
    // const filteredIcons = useMemo(() => {
    //     if (!query) return iconNames.slice(0, 50); // Show first 50 by default
    //     return iconNames
    //         .filter((name) => name.toLowerCase().includes(query.toLowerCase()))
    //         .slice(0, 50); // Limit to 50 results for performance
    // }, [query]);

    const filteredIcons = (() => {
        if (!query) return iconNames.slice(0, 50); // Show first 50 by default
        let q2 = query.toLowerCase();
        return iconNames
            .filter((name) => name.toLowerCase().includes(q2))
            .slice(0, 50); // Limit to 50 results for performance
    })();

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
                    <Autocomplete<MyOption>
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
