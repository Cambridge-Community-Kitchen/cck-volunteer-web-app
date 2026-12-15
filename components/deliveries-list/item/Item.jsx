import {
  ChatIcon,
  CheckIcon,
  ChevronDownIcon,
  ExternalLinkIcon,
  NotAllowedIcon,
  PhoneIcon,
  CopyIcon
} from '@chakra-ui/icons';
import {
  Badge,
  Box,
  Button,
  Divider,
  Menu,
  MenuButton,
  MenuDivider,
  MenuList,
  MenuItem,
  Spacer,
  Stack,
  Text,
  useClipboard
} from '@chakra-ui/react';

import PropTypes       from 'prop-types';
import React, { memo } from 'react';
import styles          from './Item.module.scss';
import { decode }      from 'pluscodes';

const Item = ({ data, markComplete, portions, unmarkComplete, userAgent }) => {
  const encodedGoogleMapsUrl = `https://www.google.com/maps/place/${ encodeURIComponent(
    data.plusCode
  ) }`;

  const { latitude, longitude } = decode(String(data.plusCode).toUpperCase().trim()) ?? {};
  const encodedOpenStreetMapUrl = `https://www.openstreetmap.org/directions?to=${latitude},${longitude}#map=19/${latitude}/${longitude}`;
  const encodedAppleMapsUrl = `https://maps.apple.com/place?coordinate=${latitude},${longitude}&name=${ encodeURIComponent(data.address) }`

  const portionsString = portions > 1 ? 'portions' : 'portion';
  const { onCopy, hasCopied } = useClipboard(data.phone);

  const isAndroid = /android/i.test(userAgent);
  const isIOS = /(iphone|ipad|ipod)/i.test(userAgent);

  if (data?.completed) {
    return (
      <>
        <li className={styles.item}>
          <Box ml="3" py="3">
            <Box
              display="flex"
              alignItems="baseline"
              justifyContent="space-between"
            >
              <Text
                color="gray.400"
                fontSize="xl"
                fontWeight="bold"
              >
                {data.name}
              </Text>

              <Box
                display="flex"
                alignItems="center"
                gap="8px"
              >
                <Text size="xs" color="gray.500" whiteSpace="nowrap">#{data.uniquePluscodeIndex}</Text>
                <Button
                  colorScheme="green"
                  mr={2}
                  onClick={unmarkComplete}
                  >
                  <CheckIcon h="5" w="5" />
                </Button>
              </Box>
            </Box>
          </Box>
        </li>
        <Divider />
      </>
    );
  }

  return (
    <>
      <li className={styles.item}>
        <Box ml="3" py="3">
          <Box
            display="flex"
            alignItems="baseline"
            justifyContent="space-between"
          >
            <Text fontSize="xl" fontWeight="bold">
              {data.name}
            </Text>
            <Text color="gray" fontSize="sm" mr="2">
              {data.plusCode}
            </Text>
          </Box>
          <Text color="gray.500">{data.address}</Text>
          <Box display="flex" alignItems="baseline">
            <Badge
              colorScheme="green"
              fontSize={24}
              minWidth={30}
              textAlign="center"
              variant="solid"
            >
              {portions}
            </Badge>
            <Text color="gray.500" ml={1} fontSize={18}>
              {portionsString}
            </Text>
          </Box>
          <Text color="gray.500" fontSize="sm">
            {data.notes}
          </Text>
          <Text color="red.500" fontSize="md">
            {data.allergies}
          </Text>
          {data.whenNotHome && (
            <Text color="gray.500" fontSize="sm">
              <strong>
                If no-one&#39;s home and you can&#39;t make contact:{' '}
              </strong>
              {data.whenNotHome}
            </Text>
          )}

          <Stack direction="row" mt="4" spacing={3}>
            {data.plusCode && (
              <Menu isLazy>
                <MenuButton
                  colorScheme="teal"
                  as={Button}
                  rightIcon={<ChevronDownIcon h="3" w="3" />}
                >
                  Find front door
                </MenuButton>
                <MenuList colorScheme="teal" lineHeight={1.2}>
                  {isAndroid && <MenuItem
                    as="a"
                    href={`geo:${ latitude },${ longitude }`}
                    icon={<ExternalLinkIcon h="3" w="3" />}
                  >
                    <div>Open in your default app</div>
                    <small>(geo urls compatible apps)</small>
                  </MenuItem>}
                  {isIOS && <MenuItem
                    as="a"
                    href={encodedAppleMapsUrl}
                    target="_blank"
                    icon={<ExternalLinkIcon h="3" w="3" />}
                  >
                    <div>Open in Apple Maps</div>
                    <small>{ latitude },{ longitude }</small>
                  </MenuItem>}
                  <MenuItem
                    as="a"
                    href={encodedGoogleMapsUrl}
                    target="_blank"
                    icon={<ExternalLinkIcon h="3" w="3" />}
                  >
                    <div>Google Maps</div>
                    <small>{ data.plusCode }</small>
                  </MenuItem>
                  <MenuItem
                    as="a"
                    href={encodedOpenStreetMapUrl}
                    target="_blank"
                    icon={<ExternalLinkIcon h="3" w="3" />}
                  >
                    <div>OpenStreetMap</div>
                    <small>{ latitude },{ longitude }</small>
                  </MenuItem>
                </MenuList>
              </Menu>
            )}
            {data.phone && (
              <Menu isLazy>
                <MenuButton
                  colorScheme="teal"
                  as={Button}
                  rightIcon={<ChevronDownIcon h="3" w="3" />}
                >
                  Call
                </MenuButton>
                <MenuList colorScheme="teal">
                  <Box px={2} py={0.5} fontWeight="bold" color="gray.800">
                    {data.phone}
                  </Box>
                  <MenuDivider />
                  <MenuItem
                    as="a"
                    href={`tel:${ data.phone }`}
                    icon={<PhoneIcon h="3" w="3" />}
                  >
                    Telephone call
                  </MenuItem>
                  <MenuItem
                    as="a"
                    href={`tel:141${ data.phone }`}
                    icon={<NotAllowedIcon h="3" w="3" />}
                  >
                    Call but withhold your number
                  </MenuItem>
                  {/^([+]44|0044|0)\s*7/.test(data.phone) && (
                    <MenuItem
                      as="a"
                      href={`sms:${ data.phone }`}
                      icon={<ChatIcon h="3" w="3" />}
                    >
                      Text Message
                    </MenuItem>
                  )}
                  <MenuItem
                    onClick={onCopy}
                    closeOnSelect={false}
                    color={hasCopied ? "green.500" : "inherit"}
                    fontWeight={hasCopied ? "semibold" : "normal"}
                    icon={<CopyIcon h="3" w="3" />}
                  >
                    {hasCopied ? "Copied to clipboard!" : "Copy number to clipboard"}
                  </MenuItem>
                </MenuList>
              </Menu>
            )}
            <Spacer />
            <Box
              display="flex"
              alignItems="center"
              gap="8px"
            >
              <Text size="xs" color="gray.500" whiteSpace="nowrap">#{data.uniquePluscodeIndex}</Text>
              <Button
                colorScheme="green"
                mr={2}
                onClick={markComplete}
                variant="outline"
              >
                <CheckIcon h="5" w="5" />
              </Button>
            </Box>
          </Stack>
        </Box>
      </li>
      <Divider />
    </>
  );
};

Item.propTypes = {
  data           : PropTypes.object.isRequired,
  markComplete   : PropTypes.func.isRequired,
  portions       : PropTypes.string.isRequired,
  unmarkComplete : PropTypes.func.isRequired,
};

export default memo(Item);
